import{j as e}from"./iframe-DEwNl1IT.js";import{C as a}from"./TextField-CCl26kC5.js";import{B as s}from"./index-DTc40CnK.js";import{P as l}from"./index-QTVHpDTl.js";import{T as d}from"./index-Cbw5ZG8W.js";import{G as n}from"./index-AiP6uNAS.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-DjqzegsI.js";import"./preload-helper-PPVm8Dsz.js";import"./index-quWjb0qH.js";import"./index-hKJYi9i0.js";import"./index-MVgG_W0q.js";import"./index-Bmk50wQa.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BmZDOV7P.js";import"./memoTheme-C6aXkHSj.js";import"./styled-DdHYw6NL.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-C45lTTAU.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-M5_Rt5a-.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CygdYZME.js";import"./SelectFocusSourceContext-BPAMHTrr.js";import"./useSlot-XIS2BuMi.js";import"./mergeSlotProps-GV2bM70s.js";import"./useForkRef-a_yXsRRH.js";import"./useSlotProps-BhFa_Mle.js";import"./Popover-B2QNnhfQ.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-1f_d1lX5.js";import"./useTheme-CeJBKDgs.js";import"./utils-DNZV8bY7.js";import"./TransitionGroupContext-r6ENrZua.js";import"./useTimeout-Bqzidk-z.js";import"./getReactElementRef-CWyjPX9r.js";import"./mergeSlotProps-Cp_hEXnt.js";import"./debounce-Be36O1Ab.js";import"./Modal-B5Ho5yv3.js";import"./useEventCallback-D7_boqTZ.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-HkbMVcKW.js";import"./Fade-BsxdgwrO.js";import"./Paper-BocgvzFt.js";import"./List-BnXEh5U5.js";import"./utils-DoM3o7-Q.js";import"./useControlled-Cb-TnRBP.js";import"./createSvgIcon--xgfodYY.js";import"./OutlinedInput-xh7SGWO0.js";import"./FormHelperText-KGtu49wu.js";import"./FormControlLabel-DzJdfFif.js";import"./Typography-CyI4pVrr.js";import"./Switch-DK0mbo1d.js";import"./SwitchBase-CtwR39a7.js";import"./ButtonBase-QS9N4iZe.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-DI3GyzGD.js";import"./RadioGroup-CzcE3jJL.js";import"./FormGroup-Cytd0jkc.js";import"./Stack-BdH_g2KO.js";import"./styled-CvUbM0bz.js";import"./Box-DQU2eVjh.js";import"./Divider-DcUUqedo.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-CDl9wuss.js";import"./FormControl-Cqejuh5Y.js";import"./isMuiElement-DQNYUH2B.js";import"./Grid-CNNmiLPu.js";import"./IconButton-RkphIPYI.js";import"./CircularProgress-De-WjXIH.js";import"./Tooltip-BeL3erH5.js";import"./Button-CMbTLkUB.js";import"./Container-CH-DVXBq.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
