import{j as e}from"./iframe-Dh-fWUF0.js";import{C as a}from"./TextField-CkvAlSkX.js";import{B as s}from"./index-BrccoWah.js";import{P as l}from"./index-Bl1qstA-.js";import{T as d}from"./index-BQyDrAgu.js";import{G as n}from"./index-TOGz-bBL.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-BnT0R3Fx.js";import"./preload-helper-PPVm8Dsz.js";import"./index-9fWfUZcK.js";import"./index-DQhyS6Hi.js";import"./index-MVgG_W0q.js";import"./index-C6aZe7L5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BspBx8IX.js";import"./memoTheme-DgWccMyk.js";import"./styled-9B1cU4XM.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DRZXfwSY.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DrSymo2o.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-CS4KuzwQ.js";import"./SelectFocusSourceContext-YWY6rCG-.js";import"./useSlot-BZgQaZ9n.js";import"./mergeSlotProps-DPC_DWPO.js";import"./useForkRef-D9qWmPFT.js";import"./useSlotProps-BBxvGbmM.js";import"./Popover-D1wS_O0H.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-Bsmgd8p8.js";import"./useTheme-BGx6lwNS.js";import"./utils-Dqt_a_8a.js";import"./TransitionGroupContext-k3inM1uA.js";import"./useTimeout-DF4ULUML.js";import"./getReactElementRef-DcjYD0D8.js";import"./mergeSlotProps-DSChS5Cf.js";import"./debounce-Be36O1Ab.js";import"./Modal-6MisMrV-.js";import"./useEventCallback-DY14pRI-.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-5-8SV1Ir.js";import"./Fade-bghSl7pS.js";import"./Paper-Dbew9Luy.js";import"./List-CUpbkGSB.js";import"./utils-DoM3o7-Q.js";import"./useControlled-B-RQaxia.js";import"./createSvgIcon-B_BC655n.js";import"./OutlinedInput-DSFziOJ4.js";import"./FormHelperText-BR2fJJAV.js";import"./FormControlLabel-DwsfVjFd.js";import"./Typography-6GhpU__1.js";import"./Switch-BTeognSJ.js";import"./SwitchBase-DX7BnGFx.js";import"./ButtonBase-B0jv5Pta.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-BCaNSY_6.js";import"./RadioGroup-BzZk8Kc3.js";import"./FormGroup-BOyg3uxs.js";import"./Stack-ho7kIQCq.js";import"./styled-Cx3W2MIp.js";import"./Box-ftCmHUD3.js";import"./Divider-CLY1TkCl.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-BVlfPjHx.js";import"./FormControl-XrQuSnhM.js";import"./isMuiElement-CyTE-oyx.js";import"./Grid-CzYK_i4-.js";import"./IconButton-C7r_oq2w.js";import"./CircularProgress-FmV9bqU3.js";import"./Tooltip-3GV-OqDu.js";import"./Button-DueTLnw-.js";import"./Container-FznuqRp4.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
