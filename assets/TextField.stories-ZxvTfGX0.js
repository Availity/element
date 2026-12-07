import{j as e}from"./iframe-CjYVgOKQ.js";import{C as a}from"./TextField-BVSQw8R8.js";import{B as s}from"./index-CZwQdxRP.js";import{P as l}from"./index-DTPHDVuh.js";import{T as d}from"./index-BJn3C7fJ.js";import{G as n}from"./index-xan-Fk2j.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-ZGExFoBZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-D-7joZfn.js";import"./index-CFX-FHIG.js";import"./index-MVgG_W0q.js";import"./index-BWfOziND.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-CU-JQjQx.js";import"./memoTheme-DXDbR1Ob.js";import"./styled-1ZXil9aj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-CrPjWl28.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-BpqUPWxF.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CF8yFXRE.js";import"./SelectFocusSourceContext-sJjSz7pl.js";import"./useSlot-CniDgRfQ.js";import"./mergeSlotProps-wAEdJYg4.js";import"./useForkRef-D9KCI3Zz.js";import"./useSlotProps-By21_Xj5.js";import"./Popover-DYaqiDia.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DwzLTAwH.js";import"./useTheme-DEUnZF1R.js";import"./utils-VSzR6mJa.js";import"./TransitionGroupContext-DsUR_LNg.js";import"./useTimeout-jLKso5Bg.js";import"./getReactElementRef-BwOAlnri.js";import"./mergeSlotProps-DKfggrKv.js";import"./debounce-Be36O1Ab.js";import"./Modal-CLlrglUS.js";import"./useEventCallback-DacZV53I.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-CJnYk4As.js";import"./Fade-nNkK7IyM.js";import"./Paper-VseMKZWB.js";import"./List-CJqocMSl.js";import"./utils-DoM3o7-Q.js";import"./useControlled-BOyp7n4s.js";import"./createSvgIcon-COjD8Sl0.js";import"./OutlinedInput-fzL98-UW.js";import"./FormHelperText-ByzFR5zb.js";import"./FormControlLabel-CmMd1tos.js";import"./Typography-BAZEBjqZ.js";import"./Switch-pWb000rK.js";import"./SwitchBase-Ou20M6iJ.js";import"./ButtonBase-Ir5SGJsO.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BwbgkKZb.js";import"./RadioGroup-PUqiRDxF.js";import"./FormGroup-cduQdokT.js";import"./Stack-ANgzKhd0.js";import"./styled-E0bSmdYt.js";import"./Box-DZWtj9Ce.js";import"./Divider-CrRzqAGC.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CFIaEZxo.js";import"./FormControl-DDsPFzfN.js";import"./isMuiElement-CeT7eBh4.js";import"./Grid-DHiHyyxl.js";import"./IconButton-CFogPSUv.js";import"./CircularProgress-BWOMZEOb.js";import"./Tooltip-CUqNkbjo.js";import"./Button-Bvrql1s5.js";import"./Container-CW8dvNop.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
