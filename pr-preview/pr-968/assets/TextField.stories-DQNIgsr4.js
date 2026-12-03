import{j as e}from"./iframe-CrcGLVvk.js";import{C as a}from"./TextField-BPZ6nfMv.js";import{B as s}from"./index-CdhoJlJC.js";import{P as l}from"./index-BKnkVvgt.js";import{T as d}from"./index-C2aqIxrC.js";import{G as n}from"./index-P_K2z3wz.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-T5U-Ld-0.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DrRiigZ2.js";import"./index-BuQgW8Z7.js";import"./index-MVgG_W0q.js";import"./index-DkQayJH2.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-D5X2RMUi.js";import"./memoTheme-B7DToaOQ.js";import"./styled-CAv6Cwvf.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CzE8Birq.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-Co_2tVHi.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-D9Dzlke9.js";import"./SelectFocusSourceContext-DnFZWP0A.js";import"./useSlot-CMbV7PNb.js";import"./mergeSlotProps-U7hTfiyJ.js";import"./useForkRef-BK-zK7i-.js";import"./useSlotProps-BTZ5wTmc.js";import"./Popover-CD5sinpU.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BjmOH2BQ.js";import"./useTheme-CpHUuxFr.js";import"./utils-D1FK6Wct.js";import"./TransitionGroupContext-CM4pCI8B.js";import"./useTimeout-CFB_-B2l.js";import"./getReactElementRef-V9_q86je.js";import"./mergeSlotProps-0nXrt5Qa.js";import"./debounce-Be36O1Ab.js";import"./Modal-5SrtvBJc.js";import"./useEventCallback-BZJsM_5Q.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CX5TK3OU.js";import"./Fade-Bnf7Hwk7.js";import"./Paper-CxZRHQuE.js";import"./List-xpgiDFGx.js";import"./utils-DoM3o7-Q.js";import"./useControlled-D92KEtLh.js";import"./createSvgIcon-BxrC3rSt.js";import"./OutlinedInput-Cy8ZyYzp.js";import"./FormHelperText-DIu9jgUG.js";import"./FormControlLabel-Cu2YUAmL.js";import"./Typography-CunPPS84.js";import"./Switch-DK27W0ed.js";import"./SwitchBase-Cjn8Lo81.js";import"./ButtonBase-D4z_Oc5J.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BmkdriOO.js";import"./RadioGroup-DzyR2pih.js";import"./FormGroup-BnfjG82B.js";import"./Stack-UR4xro09.js";import"./styled-C-WwLZ0Z.js";import"./Box-BwSR6p7D.js";import"./Divider-aNxStzAR.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BSeDAGlk.js";import"./FormControl-CPqMbIOZ.js";import"./isMuiElement-s4bY2oQx.js";import"./Grid-_VTgVqaI.js";import"./IconButton-QAJW_pwM.js";import"./CircularProgress-D0l-C9lG.js";import"./Tooltip-B7iTFHJu.js";import"./Button-Bh9og0C_.js";import"./Container-DAQ5mtxY.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    showCharacterCount: true
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    helperText: 'This is some helper text',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    displayOverflowMaxLength: true,
    showCharacterCount: true
  }
}`,...i.parameters?.docs?.source}}};const De=["_ControlledTextField","_ControlledTextFieldDisplayOverflow"];export{o as _ControlledTextField,i as _ControlledTextFieldDisplayOverflow,De as __namedExportsOrder,ze as default};
